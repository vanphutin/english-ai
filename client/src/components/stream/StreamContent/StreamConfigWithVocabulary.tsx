// StreamConfigWithVocabulary.tsx
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, LoadingSpinner } from "../../common";
import { getFolders } from "../../../api/endpoints/folders";
import { getLessons } from "../../../api";
import { getVocabulariesByLesson } from "../../../api";
import type { Folder } from "../../../api/types/folder";
import type { Lesson } from "../../../api/types/lesson";
import type { Vocabulary } from "../../../api/types/vocabulary";

interface Props {
  level: string;
  setLevel: (val: string) => void;
  contentType: string;
  setContentType: (val: string) => void;
  status: "idle" | "streaming" | "stopped";
  isCollapsed: boolean;
  setIsCollapsed: (val: boolean) => void;
  selectedVocabularies: Vocabulary[];
  setSelectedVocabularies: (vocabularies: Vocabulary[]) => void;
}

export const StreamConfigWithVocabulary: React.FC<Props> = ({
  level,
  setLevel,
  contentType,
  setContentType,
  status,
  isCollapsed,
  setIsCollapsed,
  selectedVocabularies,
  setSelectedVocabularies,
}) => {
  const [selectedFolderId, setSelectedFolderId] = useState<number | null>(null);
  const [selectedLessonIds, setSelectedLessonIds] = useState<number[]>([]);

  /* ---------- Data fetching ---------- */
  const { data: folders, isLoading: loadingFolders } = useQuery<Folder[]>({
    queryKey: ["folders"],
    queryFn: () => getFolders({ limit: 100, offset: 0 }),
  });

  const { data: lessons, isLoading: loadingLessons } = useQuery<Lesson[]>({
    queryKey: ["lessons", selectedFolderId],
    queryFn: () => getLessons(selectedFolderId!),
    enabled: selectedFolderId !== null,
  });

  const { data: vocabularies, isLoading: loadingVocabularies } = useQuery<
    Vocabulary[]
  >({
    queryKey: ["vocabularies", selectedLessonIds],
    queryFn: () =>
      Promise.all(
        selectedLessonIds.map((id) => getVocabulariesByLesson(id))
      ).then((arr) => arr.flat()),
    enabled: selectedLessonIds.length > 0,
  });

  /* ---------- Handlers ---------- */
  const toggleVocab = (vocab: Vocabulary) => {
    const exists = selectedVocabularies.some((v) => v.id === vocab.id);
    setSelectedVocabularies(
      exists
        ? selectedVocabularies.filter((v) => v.id !== vocab.id)
        : [...selectedVocabularies, vocab]
    );
  };

  const toggleAllVocab = () => {
    if (!vocabularies) return;
    const allSelected = selectedVocabularies.length === vocabularies.length;
    setSelectedVocabularies(allSelected ? [] : vocabularies);
  };

  /* ---------- Render ---------- */
  return (
    <Card className="p-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl shadow-md overflow-hidden">
      {/* Header with collapse toggle */}
      <div className="flex items-center justify-between px-6 py-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Configuration
        </h2>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          aria-label={isCollapsed ? "Expand" : "Collapse"}
        >
          <svg
            className={`w-4 h-4 text-gray-500 dark:text-gray-400 transition-transform ${
              isCollapsed ? "rotate-180" : ""
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 15l7-7 7 7"
            />
          </svg>
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isCollapsed ? "max-h-0" : "max-h-[800px]"
        }`}
      >
        <div className="px-6 pb-6 space-y-6">
          {/* 1. Difficulty Level */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Difficulty Level
            </label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              disabled={status === "streaming"}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-600 px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
            >
              <option value="beginner">🟢 Beginner</option>
              <option value="medium">🟡 Medium</option>
              <option value="advanced">🔴 Advanced</option>
            </select>
          </div>

          {/* 2. Content Topic */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Content Topic
            </label>
            <input
              type="text"
              value={contentType}
              onChange={(e) => setContentType(e.target.value)}
              placeholder="e.g., daily conversation, travel..."
              disabled={status === "streaming"}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-600 px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* 3. Optional Vocabulary */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <h3 className="text-sm font-semibold mb-3 text-gray-900 dark:text-white">
              📝 Optional Vocabulary (choose words to include)
            </h3>

            {/* Folder */}
            <div className="mb-3">
              {loadingFolders ? (
                <div className="flex justify-center py-2">
                  <LoadingSpinner className="w-5 h-5" />
                </div>
              ) : (
                <select
                  value={selectedFolderId || ""}
                  onChange={(e) =>
                    setSelectedFolderId(
                      e.target.value ? Number(e.target.value) : null
                    )
                  }
                  disabled={status === "streaming"}
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-600 px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="">📁 Select Folder (optional)</option>
                  {folders?.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Lesson */}
            {selectedFolderId && (
              <div className="mb-3">
                <h4 className="text-sm font-semibold mb-2">
                  📖 Choose lesson(s)
                </h4>
                {loadingLessons ? (
                  <LoadingSpinner className="w-5 h-5" />
                ) : (
                  <div className="max-h-40 overflow-y-auto border rounded-lg p-2 space-y-2">
                    {lessons?.map((l) => (
                      <label
                        key={l.id}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedLessonIds.includes(l.id)}
                          onChange={() =>
                            setSelectedLessonIds((prev) =>
                              prev.includes(l.id)
                                ? prev.filter((id) => id !== l.id)
                                : [...prev, l.id]
                            )
                          }
                          disabled={status === "streaming"}
                        />
                        <span className="text-sm">
                          {l.title} ({l.level})
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )}

            {selectedLessonIds.length > 0 && (
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-md">
                {selectedLessonIds.length} lessons
              </span>
            )}
            {/* Vocabulary list */}
            {selectedLessonIds.length > 0 && (
              <>
                {loadingVocabularies ? (
                  <div className="flex justify-center py-4">
                    <LoadingSpinner className="w-5 h-5" />
                  </div>
                ) : vocabularies && vocabularies.length > 0 ? (
                  <>
                    <div className="flex items-center justify-between mb-2 mt-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {selectedVocabularies.length} / {vocabularies.length}{" "}
                        selected
                      </span>
                      <button
                        onClick={toggleAllVocab}
                        className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        {selectedVocabularies.length === vocabularies.length
                          ? "Deselect All"
                          : "Select All"}
                      </button>
                    </div>

                    <div className="max-h-48 overflow-y-auto border border-gray-200 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-700/30 space-y-2">
                      {vocabularies.map((v) => (
                        <label
                          key={v.id}
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/50 dark:hover:bg-gray-600/50 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={selectedVocabularies.some(
                              (voc) => voc.id === v.id
                            )}
                            onChange={() => toggleVocab(v)}
                            disabled={status === "streaming"}
                            className="rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                          />
                          <span className="font-medium text-gray-900 dark:text-white">
                            {v.word_en}
                          </span>
                          <span className="text-xs bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded-full">
                            {v.level}
                          </span>
                        </label>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    No vocabulary found in this lesson.
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Collapsed summary */}
      {isCollapsed && (
        <div className="px-6 pb-4">
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md">
              {level}
            </span>
            {contentType && (
              <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 rounded-md truncate max-w-32">
                {contentType}
              </span>
            )}
            {selectedVocabularies.length > 0 && (
              <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-200 rounded-md">
                {selectedVocabularies.length} words
              </span>
            )}
          </div>
        </div>
      )}
    </Card>
  );
};
