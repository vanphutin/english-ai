import React from "react";
import { Card } from "../../common";

interface Props {
  level: string;
  setLevel: (val: string) => void;
  contentType: string;
  setContentType: (val: string) => void;
  status: "idle" | "streaming" | "stopped";
  isCollapsed: boolean;
  setIsCollapsed: (val: boolean) => void;
}

export const StreamConfig: React.FC<Props> = ({
  level,
  setLevel,
  contentType,
  setContentType,
  status,
  isCollapsed,
  setIsCollapsed,
}) => {
  return (
    <Card className="p-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl shadow-md overflow-hidden">
      {/* Header with collapse button */}
      <div className="flex items-center justify-between px-6 py-0 pb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Configuration
        </h2>

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors group"
          aria-label={
            isCollapsed ? "Expand configuration" : "Collapse configuration"
          }
        >
          <svg
            className={`w-4 h-4 text-gray-500 dark:text-gray-400 transition-transform duration-200 ${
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

      {/* Collapsible content */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isCollapsed ? "max-h-0" : "max-h-96"
        }`}
      >
        <div className="px-6 pb-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Difficulty Level
            </label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              disabled={status === "streaming"}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-600 px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <option value="beginner">🟢 Beginner</option>
              <option value="medium">🟡 Medium</option>
              <option value="advanced">🔴 Advanced</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Content Topic
            </label>
            <input
              type="text"
              value={contentType}
              onChange={(e) => setContentType(e.target.value)}
              placeholder="e.g., daily conversation..."
              disabled={status === "streaming"}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-600 px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all placeholder-gray-400 dark:placeholder-gray-500"
            />
          </div>
        </div>
      </div>

      {/* Collapsed state summary */}
      {isCollapsed && (
        <div className="px-6 pb-0">
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 rounded-md">
              {level === "beginner" && "🟢"}
              {level === "medium" && "🟡"}
              {level === "advanced" && "🔴"}
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </span>
            {contentType && (
              <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md truncate max-w-32">
                {contentType}
              </span>
            )}
          </div>
        </div>
      )}
    </Card>
  );
};
