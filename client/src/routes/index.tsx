import { createBrowserRouter, type RouteObject } from "react-router-dom";

import { Home } from "../pages/Home";
import { FolderPage } from "../pages/FolderPage";
import { LessonPage } from "../pages/LessonPage";
import { VocabularyPage } from "../pages/VocabularyPage";
import { UserPage } from "../pages/UserPage";
import { WordTypePage } from "../pages/WordTypePage";
import { NotFoundPage } from "../pages/NotFoundPage";

// Stream subpages
import { StreamPage } from "../pages/StreamPage";
import { StreamContentPage } from "../pages/stream/StreamContentPage";
import { StreamEvaluatePage } from "../pages/stream/StreamEvaluatePage";
import { StreamVocabularyPage } from "../pages/stream/StreamVocabularyPage";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/folders",
    element: <FolderPage />,
    children: [
      {
        path: ":folderId/lessons",
        element: <LessonPage />,
        children: [
          {
            path: ":lessonId/vocabularies",
            element: <VocabularyPage />,
          },
        ],
      },
    ],
  },
  {
    path: "/users",
    element: <UserPage />,
  },
  {
    path: "/stream",
    element: <StreamPage />,
  },
  {
    path: "/stream/content",
    element: <StreamContentPage />,
  },
  {
    path: "/stream/evaluate",
    element: <StreamEvaluatePage />,
  },
  {
    path: "/stream/vocabulary",
    element: <StreamVocabularyPage />,
  },

  // {
  //   path: "/stream",
  //   element: <StreamPage />,
  //   children: [
  //     {
  //       path: "content",
  //       element: <StreamContentPage />,
  //     },
  //     {
  //       path: "evaluate",
  //       element: <StreamEvaluatePage />,
  //     },
  //     {
  //       path: "vocabulary",
  //       element: <StreamVocabularyPage />,
  //     },
  //   ],
  // },
  {
    path: "/word-types",
    element: <WordTypePage />,
  },
  // Catch-all route for 404
  {
    path: "*",
    element: <NotFoundPage />,
  },
];

export const router = createBrowserRouter(routes);
