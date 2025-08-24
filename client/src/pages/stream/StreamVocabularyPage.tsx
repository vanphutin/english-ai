// src/components/features/StreamVocabulary/StreamVocabularyPage.tsx
import { useState } from "react";
import { useContentGeneratorStream } from "../../hooks/useContentGeneratorStream";
import { Card, Header } from "../../components/common";
import {
  SavedVocabularyCards,
  StreamingStatus,
  VocabularyEmptyState,
  VocabularyFormFields,
  VocabularyInputForm,
} from "../../components/stream/StreamVocabulary";
import type { Vocabulary } from "../../api/types/vocabulary";

export const StreamVocabularyPage: React.FC = () => {
  const [inputWord, setInputWord] = useState("");

  const {
    vocab,
    setVocab,
    savedCards,
    editingId,
    vocabStatus,
    generateVocabularyStream,
    stopVocabularyStream,
    handleVocabSave,
    handleVocabEdit,
    handleVocabDelete,
    handleVocabClear,
  } = useContentGeneratorStream();

  const handleGenerateAI = async () => {
    if (!inputWord.trim()) return;
    await generateVocabularyStream(inputWord);
  };

  const shouldShowEmptyState =
    savedCards.length === 0 && !vocab.word_en && vocabStatus !== "streaming";

  const shouldShowGeneratedForm = vocab.word_en && vocabStatus !== "streaming";

  return (
    <div className="min-h-screen bg-bg">
      <Header title="AI Vocabulary Builder" />

      <div className="container mx-auto p-4 pt-24 max-w-4xl space-y-6">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-base mb-2">
            Smart Vocabulary Generator
          </h1>
          <p className="text-muted max-w-2xl mx-auto">
            Enter any English word and let AI generate comprehensive vocabulary
            cards with definitions, examples, and more
          </p>
        </div>

        {/* Main Generator Card */}
        <Card>
          <div className="space-y-6">
            {/* Word Input Form */}
            <VocabularyInputForm
              inputWord={inputWord}
              setInputWord={setInputWord}
              onGenerate={handleGenerateAI}
              isLoading={vocabStatus === "streaming"}
            />

            {/* Streaming Status */}
            {vocabStatus === "streaming" && (
              <StreamingStatus onStop={stopVocabularyStream} />
            )}

            {/* Generated Vocabulary Form */}
            {shouldShowGeneratedForm && (
              <VocabularyFormFields
                vocab={vocab as Vocabulary}
                setVocab={(v: Vocabulary) => setVocab(v)}
                onSave={handleVocabSave}
                onClear={handleVocabClear}
                editingId={editingId}
              />
            )}
          </div>
        </Card>

        {/* Saved Vocabulary Cards */}
        <SavedVocabularyCards
          savedCards={savedCards}
          onEdit={handleVocabEdit}
          onDelete={handleVocabDelete}
        />

        {/* Empty State */}
        {shouldShowEmptyState && <VocabularyEmptyState />}
      </div>
    </div>
  );
};

export default StreamVocabularyPage;
