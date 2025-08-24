import { useContentStream } from "./useContentStream";
import { useSentenceEvaluation } from "./useSentenceEvaluation";
import { useVocabulary } from "./useVocabulary";
import { useUIState } from "./useUIState";

export const useContentGeneratorStream = (lessonId?: number) => {
  // Compose smaller hooks
  const contentStream = useContentStream();
  const sentenceEvaluation = useSentenceEvaluation();
  const vocabulary = useVocabulary();
  const uiState = useUIState();

  // Derived state
  const currentSentence =
    contentStream.sentences[sentenceEvaluation.currentSentenceIndex];
  const isComplete =
    sentenceEvaluation.currentSentenceIndex >= contentStream.sentences.length &&
    contentStream.sentences.length > 0 &&
    contentStream.status === "stopped";

  // Enhanced actions that coordinate between hooks
  const resetSession = () => {
    contentStream.resetStream();
    sentenceEvaluation.resetEvaluation();
    uiState.expandConfig();
  };

  const startStreamWithUI = async () => {
    await contentStream.startStream();
    if (contentStream.status === "streaming") {
      uiState.collapseConfig();
    }
  };

  const evaluateCurrentSentence = () => {
    if (currentSentence) {
      sentenceEvaluation.evaluateSentence(currentSentence);
    }
  };

  const saveVocabularyWithLesson = () => {
    vocabulary.saveVocabulary(lessonId);
  };

  return {
    // Content Stream
    level: contentStream.level,
    setLevel: contentStream.setLevel,
    contentType: contentStream.contentType,
    setContentType: contentStream.setContentType,
    status: contentStream.status,
    output: contentStream.output,
    sentences: contentStream.sentences,
    startStream: startStreamWithUI,
    stopStream: contentStream.stopStream,
    resetSession,

    selectedVocabularies: contentStream.selectedVocabularies,
    setSelectedVocabularies: contentStream.setSelectedVocabularies,
    useVocabularyMode: contentStream.useVocabularyMode,
    setUseVocabularyMode: contentStream.setUseVocabularyMode,

    // Sentence Evaluation
    currentSentenceIndex: sentenceEvaluation.currentSentenceIndex,
    userTranslation: sentenceEvaluation.userTranslation,
    setUserTranslation: sentenceEvaluation.setUserTranslation,
    evaluationResult: sentenceEvaluation.evaluationResult,
    isEvaluating: sentenceEvaluation.isEvaluating,
    completedSentences: sentenceEvaluation.completedSentences,
    evaluateCurrentSentence,
    handleNextSentence: sentenceEvaluation.handleNextSentence,

    // Vocabulary
    vocab: vocabulary.vocab,
    setVocab: vocabulary.setVocab,
    savedCards: vocabulary.savedCards,
    setSavedCards: vocabulary.setSavedCards,
    editingId: vocabulary.editingId,
    vocabStatus: vocabulary.status,
    generateVocabularyStream: vocabulary.generateVocabularyStream,
    stopVocabularyStream: vocabulary.stopVocabularyStream,
    handleVocabSave: saveVocabularyWithLesson,
    handleVocabEdit: vocabulary.editVocabulary,
    handleVocabDelete: vocabulary.deleteVocabulary,
    handleVocabClear: vocabulary.clearVocabulary,

    // UI State
    isCollapsed: uiState.isCollapsed,
    setIsCollapsed: uiState.setIsCollapsed,
    expandConfig: uiState.expandConfig,

    // Derived state
    currentSentence,
    isComplete,
  };
};
