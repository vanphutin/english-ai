import { Link } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";
import type { ReactNode } from "react";

interface HeaderProps {
  title: string;
  actionButton?: ReactNode;
}

export const Header = ({ title, actionButton }: HeaderProps) => (
  <header className="fixed top-0 left-0 w-full z-40 bg-white/30 dark:bg-black/30 backdrop-blur-md border-b border-white/20 dark:border-white/10 shadow-sm">
    <div className="mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
      <h1 className="text-xl font-bold text-base">{title}</h1>

      <nav className="flex items-center gap-6 text-sm font-medium">
        <Link to="/" className="text-muted hover:text-accent transition">
          Home
        </Link>
        <Link to="/folders" className="text-muted hover:text-accent transition">
          Folders
        </Link>
        <Link to="/users" className="text-muted hover:text-accent transition">
          Users
        </Link>
        <Link to="/stream" className="text-muted hover:text-accent transition">
          Stream
        </Link>
        <Link
          to="/word-types"
          className="text-muted hover:text-accent transition"
        >
          Word Types
        </Link>

        {actionButton}
        <ThemeToggle />
      </nav>
    </div>
  </header>
);
