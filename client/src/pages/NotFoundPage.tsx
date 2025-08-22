import { Link } from "react-router-dom";
import { Button } from "../components/common";

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4">
      <div className="text-center">
        {/* 404 Number */}
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-accent opacity-20 select-none">
            404
          </h1>
        </div>

        {/* Main Content */}
        <div className="max-w-md mx-auto">
          {/* Sad Face Icon */}
          <div className="mb-6">
            <svg
              className="w-16 h-16 text-muted mx-auto"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"
              />
            </svg>
          </div>

          {/* Title & Description */}
          <h2 className="text-3xl font-bold text-base mb-4">Page Not Found</h2>

          <p className="text-muted text-lg mb-8 leading-relaxed">
            Sorry, we couldn't find the page you're looking for. The page might
            have been moved, deleted, or never existed.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild>
              <Link to="/">
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
                Go Home
              </Link>
            </Button>

            <Button variant="secondary" onClick={() => window.history.back()}>
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Go Back
            </Button>
          </div>

          {/* Quick Links */}
          <div className="mt-12 pt-8 border-t border-color">
            <p className="text-muted text-sm mb-4">
              Or try visiting these popular pages:
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/folders"
                className="text-accent hover:text-accent-dark text-sm font-medium transition-colors"
              >
                Folders
              </Link>
              <span className="text-muted">•</span>
              <Link
                to="/users"
                className="text-accent hover:text-accent-dark text-sm font-medium transition-colors"
              >
                Users
              </Link>
              <span className="text-muted">•</span>
              <Link
                to="/stream"
                className="text-accent hover:text-accent-dark text-sm font-medium transition-colors"
              >
                Stream
              </Link>
              <span className="text-muted">•</span>
              <Link
                to="/word-types"
                className="text-accent hover:text-accent-dark text-sm font-medium transition-colors"
              >
                Word Types
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
